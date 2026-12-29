
package org.cloud.member.config;

import javax.sql.DataSource;

import org.apache.ibatis.session.SqlSessionFactory;
import org.mybatis.spring.SqlSessionFactoryBean;
import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.ApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.zaxxer.hikari.HikariConfig;
import com.zaxxer.hikari.HikariDataSource;

import lombok.RequiredArgsConstructor;

@Configuration // 스프링부트가 환경설정 파일로 인식.
@RequiredArgsConstructor  // final이 붙은 필드에 생성자 주입.
@MapperScan(basePackages = "org.cloud.member.mapper") // org.cloud.member.mapper 패키지에서 mapper 인터페이스를 찾아서 스프링에 등록
public class DatabaseConfig {

    // 파일 시스템이나 클래스 패스(src/main/resources)에 있는 XML 파일의 위치를 가져오기 위함.
    private final ApplicationContext applicationContext; // 스프링 컨테이너

    // [추가 설명] DB 연결 풀의 설정 객체를 생성
    // HikariCP 설정
    @Bean
    // 메서드가 반환한 객체를 스프링 컨테이너에 등록
    @ConfigurationProperties(prefix = "spring.datasource.hikari")
    // application.properties를 참고해
    // spring.datasource.hikari로 시작하는 설정값을 찾아 객체에 연결

    public HikariConfig hikariConfig() {
        return new HikariConfig();
    }

    // 실제 DB 연결 객체
    @Bean
    public DataSource dataSource() { // Hikari 설정을 이용해 MySQL과 연결할 수 있는 DataSource 객체
        return new HikariDataSource(hikariConfig());
    }

    // MyBatis 설정
    @Bean
    public SqlSessionFactory sqlSessionFactory(DataSource dataSource) throws Exception {
        // SqlSessionFactory : MyBatis 객체. DB연결과 SQL실행 관리

        SqlSessionFactoryBean factoryBean = new SqlSessionFactoryBean();
        // SqlSessionFactory 객체는 Spring 환경에서는 SqlSessionFactory를 통해 빌드

        factoryBean.setDataSource(dataSource);
        // MyBatis에 DB 연결 정보를 전달

        factoryBean.setMapperLocations(applicationContext.getResources("classpath:/mapper/**/*.xml"));
        //  SQL이 작성된 Mapper XML 파일 파일 연결

        factoryBean.setTypeAliasesPackage("org.cloud.product.dto");
        // 패키지 경로 호출
        // XML 파일에서 결과 타입, 파라미터 타입을 지정할 때 패키지 이름 생략하고 클래스 이름만 작성 가능

        factoryBean.setConfiguration(mybatiseConfig());
        //  MyBatis 세부 설정 적용(예: 카멜케이스 표기법)

        return factoryBean.getObject();
        // 완성된 SqlSessionFactory 반환
    }

    // MyBatis 옵션 설정
    @Bean
    @ConfigurationProperties(prefix = "mybatis.configuration") // application.properties에 있는 MyBatis 설정 적용
    public org.apache.ibatis.session.Configuration mybatiseConfig() {
        return new org.apache.ibatis.session.Configuration();
    }
}